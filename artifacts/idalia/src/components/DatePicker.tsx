import { useEffect, useId, useRef, useState } from "react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { expandShortYear, maskDateBR, parseDateBR } from "@/lib/date-input";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

interface DatePickerProps {
  date: Date | undefined;
  onSelect: (date: Date | undefined) => void;
  /** Nome do campo para leitores de tela. */
  label?: string;
  placeholder?: string;
  className?: string;
  disabled?: (date: Date) => boolean;
}

const toText = (date: Date | undefined) => (date ? format(date, "dd/MM/yyyy") : "");

/** Campo de data que aceita digitação (dd/mm/aaaa) ou escolha no calendário. */
export function DatePicker({
  date,
  onSelect,
  label = "Data",
  placeholder = "dd/mm/aaaa",
  className,
  disabled,
}: DatePickerProps) {
  const [text, setText] = useState(() => toText(date));
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);
  const errorId = useId();
  // Evita que a data emitida pela própria digitação reescreva o texto em edição.
  const emittedWhileTyping = useRef(false);

  useEffect(() => {
    if (emittedWhileTyping.current) {
      emittedWhileTyping.current = false;
      return;
    }
    setText(toText(date));
    setError("");
  }, [date]);

  const emit = (next: Date | undefined) => {
    if (!next && !date) return;
    emittedWhileTyping.current = true;
    onSelect(next);
  };

  const commit = (value: string) => {
    if (value.length < 10) {
      setError("");
      emit(undefined);
      return;
    }
    const parsed = parseDateBR(value);
    if (!parsed) {
      setError("Data inválida. Use dd/mm/aaaa.");
      emit(undefined);
      return;
    }
    if (disabled?.(parsed)) {
      setError("Data fora do intervalo permitido.");
      emit(undefined);
      return;
    }
    setError("");
    emit(parsed);
  };

  const handleChange = (raw: string) => {
    const value = maskDateBR(raw);
    setText(value);
    commit(value);
  };

  const handleBlur = () => {
    const value = expandShortYear(text);
    if (value !== text) {
      setText(value);
      commit(value);
    } else if (value.length > 0 && value.length < 10) {
      setError("Data incompleta. Use dd/mm/aaaa.");
    }
  };

  return (
    <div className={cn("space-y-1", className)}>
      <div className="relative">
        <Input
          type="text"
          inputMode="numeric"
          autoComplete="off"
          aria-label={label}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          placeholder={placeholder}
          value={text}
          onChange={(e) => handleChange(e.target.value)}
          onBlur={handleBlur}
          className="input-glass pr-11 tabular-nums"
        />
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={`Abrir calendário: ${label}`}
              className="absolute right-1 top-1/2 h-8 w-8 -translate-y-1/2 text-muted-foreground"
            >
              <CalendarIcon className="h-4 w-4" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="end">
            <Calendar
              mode="single"
              selected={date}
              defaultMonth={date}
              onSelect={(next) => {
                onSelect(next);
                setOpen(false);
              }}
              disabled={disabled}
              initialFocus
              className={cn("p-3 pointer-events-auto")}
              locale={ptBR}
            />
          </PopoverContent>
        </Popover>
      </div>
      {error && (
        <p id={errorId} role="alert" className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
