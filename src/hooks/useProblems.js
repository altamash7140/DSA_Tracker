import { useStorage } from './useStorage';
import { today, addDays } from '../utils/dateUtils';
import { REVISION_INTERVALS } from '../utils/constants';
import { SAMPLE_PROBLEMS } from '../utils/sampleData';

export function useProblems() {
  const [problems, setProblems] = useStorage('dsa_problems', SAMPLE_PROBLEMS);

  /**
   * Add a new problem or update an existing one.
   */
  const addOrUpdate = (data, editId = null) => {
    if (editId) {
      setProblems((prev) =>
        prev.map((p) => (p.id === editId ? { ...p, ...data } : p))
      );
    } else {
      const newProblem = {
        ...data,
        id: Date.now().toString(),
        revisionSchedule: [],
        revisionIndex: 0,
        solvedDate: null,
        createdAt: today(),
      };
      if (data.status === 'solved') {
        newProblem.solvedDate = today();
        newProblem.revisionSchedule = REVISION_INTERVALS.map((d) =>
          addDays(today(), d)
        );
      }
      setProblems((prev) => [newProblem, ...prev]);
    }
  };

  /**
   * Delete a problem by id.
   */
  const deleteProblem = (id) =>
    setProblems((prev) => prev.filter((p) => p.id !== id));

  /**
   * Toggle a problem between solved and unsolved.
   */
  const toggleSolved = (id) => {
    setProblems((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        if (p.status !== 'unsolved') {
          // Un-solve it
          return {
            ...p,
            status: 'unsolved',
            solvedDate: null,
            revisionSchedule: [],
            revisionIndex: 0,
          };
        }
        // Mark solved and schedule revisions
        const sd = today();
        return {
          ...p,
          status: 'solved',
          solvedDate: sd,
          revisionSchedule: REVISION_INTERVALS.map((d) => addDays(sd, d)),
          revisionIndex: 0,
        };
      })
    );
  };

  /**
   * Mark a revision as done, advance to next interval.
   */
  const markRevised = (id) => {
    setProblems((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const ni = p.revisionIndex + 1;
        return { ...p, revisionIndex: ni };
      })
    );
  };

  /**
   * Reset all problems to sample data (useful for demo / testing).
   */
  const resetToSample = () => setProblems(SAMPLE_PROBLEMS);

  return { problems, addOrUpdate, deleteProblem, toggleSolved, markRevised, resetToSample };
}
