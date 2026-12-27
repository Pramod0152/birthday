import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Bold, Italic, List, ListOrdered, Redo2, Underline, Undo2 } from "lucide-react";

interface Props {
  value: string;
  label: string;
  onChange: (html: string) => void;
}

/** `value` is the starting content; the editor owns the text after that. */
export default function RichTextEditor({ value, label, onChange }: Props) {
  const editor = useEditor({
    extensions: [StarterKit],
    content: value,
    shouldRerenderOnTransaction: true, // keeps the toolbar highlights current
    editorProps: {
      attributes: {
        "aria-label": label,
        class: "letter-body min-h-64 px-4 py-3 font-body leading-[1.75] outline-none",
      },
    },
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
  });
  if (!editor) return null;

  const tools = [
    { name: "Bold", Icon: Bold, on: editor.isActive("bold"), run: () => editor.chain().focus().toggleBold().run() },
    { name: "Italic", Icon: Italic, on: editor.isActive("italic"), run: () => editor.chain().focus().toggleItalic().run() },
    { name: "Underline", Icon: Underline, on: editor.isActive("underline"), run: () => editor.chain().focus().toggleUnderline().run() },
    { name: "Bullet list", Icon: List, on: editor.isActive("bulletList"), run: () => editor.chain().focus().toggleBulletList().run() },
    { name: "Numbered list", Icon: ListOrdered, on: editor.isActive("orderedList"), run: () => editor.chain().focus().toggleOrderedList().run() },
    { name: "Undo", Icon: Undo2, on: false, run: () => editor.chain().focus().undo().run() },
    { name: "Redo", Icon: Redo2, on: false, run: () => editor.chain().focus().redo().run() },
  ];

  return (
    <div className="overflow-hidden rounded-xl border border-blush bg-white focus-within:border-wine">
      <div className="flex flex-wrap gap-1 border-b border-blush bg-blush/20 p-1.5">
        {tools.map(({ name, Icon, on, run }) => (
          <button
            key={name}
            type="button"
            aria-label={name}
            title={name}
            aria-pressed={on}
            onClick={run}
            className={`rounded-lg p-2 ${on ? "bg-wine text-cream" : "text-wine"}`}
          >
            <Icon size={17} />
          </button>
        ))}
      </div>
      <EditorContent editor={editor} />
    </div>
  );
}
