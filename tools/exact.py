"""Exacte controle met OR-Tools CP-SAT: bestaat er een schema zonder herhaalde partner en
zonder herhaalde tegenstander?  Antwoord: PERFECT (schema gevonden), ONMOGELIJK (bewezen) of ONBEKEND
(tijd op).  Gebruik: python3 tools/exact.py <spelers> <velden> <rondes> [gelijk] [seconden] [uitvoerbestand]
Vereist: pip install ortools
"""
import sys, math, json
from ortools.sat.python import cp_model

def plan(n, courts, rounds, equal):
    m = max(0, min(courts, n // 4)); per = [m] * rounds; total = m * rounds
    step = n // math.gcd(n, 4); eq = total // step * step; trimmed = total - eq
    if equal and eq > 0 and trimmed < m and trimmed:
        per[-1] = m - trimmed; total = eq
    return per, total

def solve(n, courts, rounds, equal, seconds, workers=4, groups=None):
    # groups: optioneel, per ronde een lijst viertallen die vastliggen (wie met wie op een veld; de koppels blijven vrij)
    per, total = plan(n, courts, rounds, equal)
    lo, hi = total * 4 // n, -(-total * 4 // n)
    M = cp_model.CpModel()
    P = range(n)
    t = {}                                    # t[r,c,s,p]: speler p speelt in ronde r op veld c aan kant s
    for r in range(rounds):
        for c in range(per[r]):
            for s in (0, 1):
                for p in P: t[r, c, s, p] = M.NewBoolVar(f"t{r}_{c}_{s}_{p}")
                M.Add(sum(t[r, c, s, p] for p in P) == 2)
        for p in P:
            M.AddAtMostOne(t[r, c, s, p] for c in range(per[r]) for s in (0, 1))
    for p in P:                               # eerlijk verdeeld: iedereen lo of hi matchen
        k = sum(t[r, c, s, p] for r in range(rounds) for c in range(per[r]) for s in (0, 1))
        M.Add(k >= lo); M.Add(k <= hi)
    for p in P:
        for q in range(p + 1, n):
            part, opp = [], []
            for r in range(rounds):
                for c in range(per[r]):
                    for s in (0, 1):
                        b = M.NewBoolVar("")
                        M.AddBoolOr([t[r, c, s, p].Not(), t[r, c, s, q].Not(), b])   # samen aan één kant -> b
                        part.append(b)
                    for s in (0, 1):
                        b = M.NewBoolVar("")
                        M.AddBoolOr([t[r, c, s, p].Not(), t[r, c, 1 - s, q].Not(), b])
                        opp.append(b)
            M.AddAtMostOne(part); M.AddAtMostOne(opp)
    # symmetrie breken: ronde 1 ligt vast (spelers 0..), veldvolgorde en kant via de laagste speler
    fixed = len(groups) if groups else 1
    if groups:
        for r, gs in enumerate(groups):
            for c, g in enumerate(gs):
                for p in g: M.Add(t[r, c, 0, p] + t[r, c, 1, p] == 1)
                M.Add(t[r, c, 0, min(g)] == 1)
    else:
        for c in range(per[0]):
            for i in range(4): M.Add(t[0, c, i // 2, 4 * c + i] == 1)
    for r in range(fixed, rounds):
        if per[r]:
            # de laagst genummerde speler die speelt op veld c staat aan kant 0; velden oplopend op die speler
            mn = []
            for c in range(per[r]):
                v0 = M.NewIntVar(0, n - 1, ""); v1 = M.NewIntVar(0, n - 1, "")
                for p in P:
                    M.Add(v0 <= p).OnlyEnforceIf(t[r, c, 0, p]); M.Add(v1 <= p).OnlyEnforceIf(t[r, c, 1, p])
                M.AddBoolOr([t[r, c, 0, p] for p in P])
                # v0 = min van kant 0: minstens één speler met p == v0
                e0 = [M.NewBoolVar("") for p in P]; e1 = [M.NewBoolVar("") for p in P]
                for p in P:
                    M.AddImplication(e0[p], t[r, c, 0, p]); M.Add(v0 == p).OnlyEnforceIf(e0[p])
                    M.AddImplication(e1[p], t[r, c, 1, p]); M.Add(v1 == p).OnlyEnforceIf(e1[p])
                M.AddExactlyOne(e0); M.AddExactlyOne(e1)
                M.Add(v0 < v1); mn.append(v0)
            for a, b in zip(mn, mn[1:]): M.Add(a < b)
    S = cp_model.CpSolver()
    S.parameters.max_time_in_seconds = seconds; S.parameters.num_workers = workers
    st = S.Solve(M)
    if st in (cp_model.OPTIMAL, cp_model.FEASIBLE):
        out = []
        for r in range(rounds):
            ms, used = [], set()
            for c in range(per[r]):
                a = [p for p in P if S.Value(t[r, c, 0, p])]; b = [p for p in P if S.Value(t[r, c, 1, p])]
                ms.append(a + b); used.update(a + b)
            out.append({"matches": ms, "rest": [p for p in P if p not in used]})
        return "PERFECT", out, S.WallTime()
    return ("ONMOGELIJK" if st == cp_model.INFEASIBLE else "ONBEKEND"), None, S.WallTime()

if __name__ == "__main__":
    n, courts, rounds = map(int, sys.argv[1:4])
    equal = len(sys.argv) > 4 and sys.argv[4] == "gelijk"
    seconds = float(sys.argv[5]) if len(sys.argv) > 5 else 300
    res, sched, wall = solve(n, courts, rounds, equal, seconds)
    print(json.dumps({"n": n, "velden": courts, "rondes": rounds, "gelijk": equal, "resultaat": res, "seconden": round(wall, 1), "rounds": sched}))
