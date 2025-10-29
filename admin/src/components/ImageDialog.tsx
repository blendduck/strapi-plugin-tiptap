import * as React from 'react';
import type { Schema } from '@strapi/types';
import { useStrapiApp } from '@strapi/strapi/admin';
import { Box, Flex, FlexComponent } from '@strapi/design-system';
import { styled, css } from 'styled-components';
import { type Editor } from "@tiptap/react"
import { useTiptapEditor } from "@/hooks/use-tiptap-editor"

const IMAGE_SCHEMA_FIELDS = [
  'name',
  'alternativeText',
  'url',
  'caption',
  'width',
  'height',
  'formats',
  'hash',
  'ext',
  'mime',
  'size',
  'previewUrl',
  'provider',
  'provider_metadata',
  'createdAt',
  'updatedAt',
];

const pick = <T extends object, K extends keyof T>(object: T, keys: K[]): Pick<T, K> => {
  const entries = keys.map((key) => [key, object[key]]);
  return Object.fromEntries(entries);
};

interface ImageDialogProps {
  editor: Editor | null;
  open: boolean;
  onOpenChange: (value: boolean) => void;
}
export const ImageDialog = ({
  editor: providedEditor,
  open,
  onOpenChange,
}: ImageDialogProps) => {
  const isOpen = open
  const components = useStrapiApp('ImageDialog', (state) => state.components);
  const { editor } = useTiptapEditor(providedEditor)

  if (!components || !isOpen || !editor) return null;

  const MediaLibraryDialog = components['media-library'] as React.ComponentType<{
    allowedTypes: Schema.Attribute.MediaKind[];
    onClose: () => void;
    onSelectAssets: (_images: Schema.Attribute.MediaValue<true>) => void;
  }>;

  const handleSelectAssets = (images: Schema.Attribute.MediaValue<true>) => {
    images.forEach((image) => {
      // Create an object with imageSchema defined and exclude unnecessary props coming from media library config
      const expectedImage = pick(image, IMAGE_SCHEMA_FIELDS);
      editor.chain().focus().setImage({ src: expectedImage.url }).run()
    });

    onOpenChange(false);
  };

  return (
    <MediaLibraryDialog
      allowedTypes={['images']}
      onClose={() => onOpenChange(false)}
      onSelectAssets={handleSelectAssets}
    />
  );
};

