import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { differenceInCalendarDays, subDays } from "date-fns";
import {
  calculateFertilePeriod,
  calculateGestationalAgeFromLMP,
  calculateGestationalAgeFromTransfer,
  calculateGestationalAgeFromUltrasound,
  getPrenatalCareRecommendations,
  trimesterFromWeeks,
} from "@/lib/calculators";

const TODAY = new Date(2026, 11, 10, 10, 30);
const day = (offset: number) => subDays(new Date(2026, 11, 10), offset);
const at = (weeks: number, days = 0) => day(weeks * 7 + days);

describe("trimestre da gestação", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(TODAY);
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it.each([
    [0, 1],
    [13, 1],
    [14, 2],
    [27, 2],
    [28, 3],
    [40, 3],
  ])("com %i semanas completas, é o %iº", (weeks, trimester) => {
    expect(trimesterFromWeeks(weeks)).toBe(trimester);
  });

  it("13 semanas e 6 dias ainda é primeiro trimestre, pelos três métodos", () => {
    expect(calculateGestationalAgeFromLMP(at(13, 6))).toMatchObject({ weeks: 13, days: 6, currentTrimester: 1 });
    expect(calculateGestationalAgeFromUltrasound(at(5, 6), 8, 0)).toMatchObject({ weeks: 13, days: 6, currentTrimester: 1 });
    // Embrião de cinco dias: 2 semanas e 5 dias no dia da transferência.
    expect(calculateGestationalAgeFromTransfer(at(11, 1), 5)).toMatchObject({ weeks: 13, days: 6, currentTrimester: 1 });
  });

  it("27 semanas e 6 dias ainda é segundo trimestre", () => {
    expect(calculateGestationalAgeFromLMP(at(27, 6)).currentTrimester).toBe(2);
    expect(calculateGestationalAgeFromLMP(at(28)).currentTrimester).toBe(3);
  });

  it("os cuidados de pré-natal seguem o mesmo corte", () => {
    expect(getPrenatalCareRecommendations(13)).toEqual(getPrenatalCareRecommendations(8));
    expect(getPrenatalCareRecommendations(27)).toEqual(getPrenatalCareRecommendations(20));
    expect(getPrenatalCareRecommendations(28)).toEqual(getPrenatalCareRecommendations(36));
  });

  it("a DPP da FIV é a transferência mais 261 ou 263 dias", () => {
    const transfer = new Date(2026, 11, 9);
    expect(differenceInCalendarDays(calculateGestationalAgeFromTransfer(transfer, 5).dueDate, transfer)).toBe(261);
    expect(differenceInCalendarDays(calculateGestationalAgeFromTransfer(transfer, 3).dueDate, transfer)).toBe(263);
  });
});

describe("janela fértil", () => {
  it("tem seis dias e termina na ovulação", () => {
    const start = new Date(2026, 11, 1);
    const result = calculateFertilePeriod(start, new Date(2026, 11, 5), 28);

    expect(result.ovulationDay).toEqual(new Date(2026, 11, 15));
    expect(result.fertileEnd).toEqual(result.ovulationDay);
    expect(differenceInCalendarDays(result.fertileEnd, result.fertileStart) + 1).toBe(6);
    expect(result.nextPeriodStart).toEqual(new Date(2026, 11, 29));
  });
});
