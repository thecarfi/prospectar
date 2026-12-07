import { Directive, ElementRef, OnDestroy, OnInit, inject } from '@angular/core';

const SELETOR_CAMPOS = 'input, textarea, select, mat-select, button';

/**
 * Ao pressionar Enter em um campo, move o foco para o próximo campo do container,
 * reproduzindo o comportamento da tecla Tab.
 *
 * O listener é registrado na fase de captura para que o Enter seja tratado antes de
 * componentes do Material (por exemplo, o mat-select, que abre o dropdown com Enter).
 * Quando o autocomplete está aberto com uma opção destacada, o evento não é tratado
 * aqui, permitindo que o Material selecione a opção.
 */
@Directive({
  selector: '[appEnterProximo]',
  standalone: true,
})
export class EnterProximoDirective implements OnInit, OnDestroy {
  private readonly elemento = inject<ElementRef<HTMLElement>>(ElementRef);

  private readonly aoPressionarTecla = (evento: KeyboardEvent): void => {
    if (evento.key !== 'Enter' || evento.defaultPrevented || evento.isComposing) {
      return;
    }
    if (evento.ctrlKey || evento.altKey || evento.shiftKey || evento.metaKey) {
      return;
    }

    const alvo = evento.target as HTMLElement | null;
    if (!alvo || !alvo.matches('input, mat-select')) {
      return;
    }
    if (alvo.hasAttribute('disabled') || alvo.getAttribute('aria-disabled') === 'true') {
      return;
    }

    if (
      alvo.getAttribute('aria-expanded') === 'true' &&
      alvo.getAttribute('aria-activedescendant')
    ) {
      return;
    }

    const campos = this.listarCampos();
    const indice = campos.indexOf(alvo);
    const proximo = indice >= 0 ? campos[indice + 1] : undefined;
    if (!proximo) {
      return;
    }

    evento.preventDefault();
    evento.stopPropagation();
    proximo.focus();
  };

  ngOnInit(): void {
    this.elemento.nativeElement.addEventListener('keydown', this.aoPressionarTecla, true);
  }

  ngOnDestroy(): void {
    this.elemento.nativeElement.removeEventListener('keydown', this.aoPressionarTecla, true);
  }

  private listarCampos(): HTMLElement[] {
    return Array.from(
      this.elemento.nativeElement.querySelectorAll<HTMLElement>(SELETOR_CAMPOS),
    ).filter(
      (campo) =>
        !campo.hasAttribute('disabled') &&
        (campo as HTMLButtonElement).disabled !== true &&
        campo.getAttribute('aria-disabled') !== 'true' &&
        campo.getClientRects().length > 0,
    );
  }
}
