"""Exact minimum met OR-Tools CP-SAT: het kleinste aantal herhaalde tegenstanders (zonder herhaalde partner),
en daarbinnen zo weinig mogelijk twee keer na elkaar rusten.
Gebruik: python3 tools/exact_min.py <spelers> <velden> <rondes> [gelijk|x] [seconden]
Uitvoer (JSON): resultaat OPTIMAAL (bewezen minimum) of BESTE (tijd op; 'ondergrens' is wel bewezen).
"""
import sys, json
from ortools.sat.python import cp_model
from exact import plan

def solve(n, courts, rounds, equal, seconds, workers=4):
    per, total = plan(n, courts, rounds, equal)
    lo, hi = total * 4 // n, -(-total * 4 // n)
    M = cp_model.CpModel(); P = range(n); t = {}
    for r in range(rounds):
        for c in range(per[r]):
            for s in (0, 1):
                for p in P: t[r, c, s, p] = M.NewBoolVar(f"t{r}_{c}_{s}_{p}")
                M.Add(sum(t[r, c, s, p] for p in P) == 2)
        for p in P: M.AddAtMostOne(t[r, c, s, p] for c in range(per[r]) for s in (0, 1))
    for p in P:
        k = sum(t[r, c, s, p] for r in range(rounds) for c in range(per[r]) for s in (0, 1))
        M.Add(k >= lo); M.Add(k <= hi)
    excess = []
    for p in P:
        for q in range(p + 1, n):
            part, opp = [], []
            for r in range(rounds):
                for c in range(per[r]):
                    for s in (0, 1):
                        b = M.NewBoolVar(""); M.AddBoolOr([t[r, c, s, p].Not(), t[r, c, s, q].Not(), b]); part.append(b)
                        b = M.NewBoolVar(""); M.AddBoolOr([t[r, c, s, p].Not(), t[r, c, 1 - s, q].Not(), b]); opp.append(b)
            M.AddAtMostOne(part)
            e = M.NewIntVar(0, len(opp), ""); M.Add(e >= sum(opp) - 1); excess.append(e)
    consec = []
    for p in P:
        for r in range(rounds - 1):
            b = M.NewBoolVar("")        # b = 1 als p in ronde r en r+1 rust
            M.Add(b >= 1 - sum(t[r, c, s, p] for c in range(per[r]) for s in (0, 1)) - sum(t[r + 1, c, s, p] for c in range(per[r + 1]) for s in (0, 1)))
            consec.append(b)
    for c in range(per[0]):             # symmetrie: ronde 1 ligt vast
        for i in range(4): M.Add(t[0, c, i // 2, 4 * c + i] == 1)
    M.Minimize(100 * sum(excess) + sum(consec))
    S = cp_model.CpSolver(); S.parameters.max_time_in_seconds = seconds; S.parameters.num_workers = workers
    st = S.Solve(M)
    if st not in (cp_model.OPTIMAL, cp_model.FEASIBLE): return {"resultaat": "GEEN"}
    out = []
    for r in range(rounds):
        ms, used = [], set()
        for c in range(per[r]):
            a = [p for p in P if S.Value(t[r, c, 0, p])]; b = [p for p in P if S.Value(t[r, c, 1, p])]
            ms.append(a + b); used.update(a + b)
        out.append({"matches": ms, "rest": [p for p in P if p not in used]})
    obj = int(round(S.ObjectiveValue())); bound = int(S.BestObjectiveBound() + 0.999)
    return {"resultaat": "OPTIMAAL" if st == cp_model.OPTIMAL else "BESTE", "herhaalde_tegenstanders": obj // 100, "rust_na_elkaar": obj % 100,
            "ondergrens": obj // 100 if st == cp_model.OPTIMAL else bound // 100, "seconden": round(S.WallTime(), 1), "rounds": out}

if __name__ == "__main__":
    n, courts, rounds = map(int, sys.argv[1:4])
    equal = len(sys.argv) > 4 and sys.argv[4] == "gelijk"
    res = solve(n, courts, rounds, equal, float(sys.argv[5]) if len(sys.argv) > 5 else 300)
    print(json.dumps({"n": n, "velden": courts, "rondes": rounds, "gelijk": equal, **res}))
