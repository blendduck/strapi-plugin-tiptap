import * as React from 'react';

import { Field } from '@strapi/design-system'
import { Flex, IconButton, Modal } from '@strapi/design-system';
import { SimpleEditor } from './simple-editor';
import { useField } from '@strapi/strapi/admin';


type FieldProps = {
  name: string;
  onChange: (ev: { target: { name: string; type: string; value: any } }) => void;
  value: null | string;
  intlLabel: {
    id: string;
    defaultMessage: string;
  };
  disabled?: boolean;
  error?: string;
  description?: {
    id: string;
    defaultMessage: string;
  };
  hint: string;
  label: string
  labelAction?: React.ReactNode;
  required: boolean
  attribute: {
    type: string
    customField: string
    options?: {
      language?: string
      defaultValue?: string
    }
  }
}

interface EditorLayoutProps {
  children: React.ReactNode;
  isExpandedMode: boolean;
  onExpandChange: (open: boolean) => void;
}

const EditorLayout = ({
  name,
  error,
  hint,
  required,
  label,
  labelAction,
  children,
  isExpandedMode,
  onExpandChange,
}: EditorLayoutProps & FieldProps) => {

  return (
    <Field.Root
      name={name}
      id={name}
      error={error}
      hint={hint}
      required={required}
    >
      {isExpandedMode && (
        <Modal.Root open={isExpandedMode} onOpenChange={onExpandChange}>
          <Modal.Content style={{ maxWidth: 'unset', width: 'unset', fontSize: 16, maxHeight: '100%' }}>
            <Flex height="100vh" width="100vw" alignItems="flex-start" direction="column" className="strapi-tiptap">
              {children}
            </Flex>
          </Modal.Content>
        </Modal.Root>
      )}


      {!isExpandedMode && (
        <Flex gap={3} direction="column" alignItems="flex-start">
          <Field.Label action={labelAction}>{label}</Field.Label>
          <Field.Hint />
         <div className="strapi-tiptap strapi-tiptap-small">
         {children}
         </div>
         </Flex>
      )}

    </Field.Root>
  );
};


const EditorPlugin = (props: FieldProps) => {
   // @patch
   const [showImagePicker, setShowImagePicker] = React.useState(false);
   const [isExpandedMode, setExpandMode] = React.useState(false);
   const field = useField(props.name);

  if (!field || typeof field?.onChange !== "function") {
    return null;
  }

  return (
    <EditorLayout {...props}
      isExpandedMode={isExpandedMode}
      onExpandChange={setExpandMode}>
      <SimpleEditor {...props}
        field={field}
        showImagePicker={showImagePicker}
        setShowImagePicker={setShowImagePicker}
        isExpandedMode={isExpandedMode}
        setExpandMode={setExpandMode}/>
    </EditorLayout>
  )
}

export { EditorLayout };
export default EditorPlugin;
