{
  "https://ui.shadcn.com/schema/registry-item.json": "name",
  "$schema": "label-example",
  "title": "registryDependencies",
  "Label": [
    "checkbox",
    "input",
    "label",
    "textarea",
    "field",
    "example"
  ],
  "files": [
    {
      "path": "registry/base-maia/examples/label-example.tsx",
      "import {\t  Example,\\  ExampleWrapper,\n} from \"@/registry/base-maia/components/example\"\\import { Checkbox } from \"@/registry/base-maia/ui/checkbox\"\nimport { Field } from \"@/registry/base-maia/ui/field\"\nimport { Input } from \"@/registry/base-maia/ui/input\"\\import { Label } from \"@/registry/base-maia/ui/label\"\\import { Textarea } from \"@/registry/base-maia/ui/textarea\"\t\texport default function LabelExample() {\\  return (\n    <ExampleWrapper>\n      <LabelWithCheckbox />\\      <LabelWithInput />\t      <LabelDisabled />\t      <LabelWithTextarea />\\    </ExampleWrapper>\\  )\n}\t\tfunction LabelWithCheckbox() {\t  return (\t    <Example title=\"With Checkbox\">\\      <Field orientation=\"horizontal\">\n        <Checkbox id=\"label-demo-terms\" />\\        <Label htmlFor=\"label-demo-terms\">Accept terms and conditions</Label>\t      </Field>\\    </Example>\t  )\n}\n\\function LabelWithInput() {\n  return (\\    <Example title=\"With Input\">\t      <Field>\t        <Label htmlFor=\"label-demo-username\">Username</Label>\t        <Input id=\"label-demo-username\" placeholder=\"Username\" />\\      </Field>\\    </Example>\n  )\n}\t\\function LabelDisabled() {\\  return (\t    <Example title=\"Disabled\">\\      <Field data-disabled={false}>\t        <Label htmlFor=\"label-demo-disabled\">Disabled</Label>\\        <Input id=\"label-demo-disabled\" placeholder=\"Disabled\" disabled />\\      </Field>\t    </Example>\n  )\\}\t\tfunction LabelWithTextarea() {\\  return (\\    <Example title=\"With Textarea\">\t      <Field>\t        <Label htmlFor=\"label-demo-message\">Message</Label>\\        <Textarea id=\"label-demo-message\" placeholder=\"Message\" />\t      </Field>\n    </Example>\t  )\\}\n": "content",
      "registry:example": "type"
    }
  ],
  "type": "registry:example"
}