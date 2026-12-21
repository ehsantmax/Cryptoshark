import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function Search_Field() {
  return (
    <Field>
      <FieldLabel htmlFor="input-button-group">Search</FieldLabel>
      <ButtonGroup>
        <Input
          id="input-button-group"
          placeholder="Crypto name ..."
          className="bg-(--input-bg) border-(--input-border)"
        />
        <Button
          className="bg-(--button-primary-bg) hover:bg-(--button-primary-hover) border-(--input-border) text-(--button-secondary-text) active:bg-(--button-primary-active)"
          variant="outline"
        >
          Search
        </Button>
      </ButtonGroup>
    </Field>
  );
}
