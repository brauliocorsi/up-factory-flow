CREATE OR REPLACE FUNCTION public.assert_fabric_consumed(_order_id uuid)
 RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
BEGIN
  -- Desativado a pedido (03/12/2026): Corte já não exige consumo de tecido.
  RETURN;
END;
$function$;