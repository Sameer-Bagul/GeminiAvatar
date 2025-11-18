export function TypingIndicator() {
  return (
    <div className="flex items-start gap-3 max-w-[80%]" data-testid="indicator-typing">
      <div className="flex-1">
        <div className="inline-flex px-4 py-3 rounded-2xl bg-muted">
          <div className="flex gap-1.5">
            <div className="h-2 w-2 rounded-full bg-muted-foreground/60 animate-bounce [animation-delay:-0.3s]" />
            <div className="h-2 w-2 rounded-full bg-muted-foreground/60 animate-bounce [animation-delay:-0.15s]" />
            <div className="h-2 w-2 rounded-full bg-muted-foreground/60 animate-bounce" />
          </div>
        </div>
      </div>
    </div>
  );
}
