/** Campo invisível para pessoas: se chegar preenchido, quem enviou foi um robô. */
export const CAMPO_ISCA = "confirma_url";

export function CampoIsca() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <input type="text" name={CAMPO_ISCA} tabIndex={-1} autoComplete="off" defaultValue="" />
    </div>
  );
}
