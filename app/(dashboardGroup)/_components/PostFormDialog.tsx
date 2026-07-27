"use client"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { IPost } from "@/lib/types"
import { PencilIcon } from "lucide-react"
import React, { useActionState, useEffect, useState } from 'react'
import { toast } from 'sonner';

type PostFormDialogProps = {
    mode: "create" | "edit";
    post ?: IPost;
}

const PostFormDialog = ({mode, post}: PostFormDialogProps) => {
  const [open, setOpen] = useState(false);

  const action = mode === "edit" && post 
  ? () => {}
  : () => {};

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [state, formAction, pending] = useActionState(action, null) as any;

  useEffect(() => {
    if(!state)return;
    if(state.success){
        toast.success(state.success || (mode === "edit" ? "Post updated successfully": "Post created successfully"));
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setOpen(false);
    }else {
        toast.error(state.message || "Something went wrong");
    }
  }, [state, mode]);
  return (
    <div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>{
                mode === "edit" ? (
                    <Button variant="outline" size="sm">
                        <PencilIcon data-icon="inline-start" />
                        edit
                    </Button>
                ): (
                   <Button variant="outline" size="sm">
                        <PencilIcon data-icon="inline-start" />
                        Create Post
                    </Button> 
                )
            }
        </DialogTrigger> 
        <DialogContent className="mx-w-lg">
          <DialogHeader>
            <DialogTitle>{mode === "edit" ? "Edit Post" : "Create Post"}</DialogTitle>
          </DialogHeader>
          <form action={formAction} className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="content">Content</Label>
                <Textarea 
                    id="content"
                    name="content"
                    defaultValue={post?.content}
                    required
                    className="min-h-32"
                />
            </div>
            <div className="space-y-2">
                <Label htmlFor="thumbnail">Thumbnail URL</Label>
                <Input 
                    id="thumbnail"
                    name="thumbnail"
                    defaultValue={post?.thumbnail ?? ""}
                    placeholder="http://..."
                />
            </div>
            <div className="space-y-2">
                <Label htmlFor="thumbnail">Thumbnail URL</Label>
                <Input 
                    id="tags"
                    name="tags"
                    defaultValue={post?.tags}
                    placeholder="tech, sports"
                />
            </div>
            <Label className="flex items-center gap-2">
                <Checkbox name="isPremium" defaultChecked={post?.isPremium} />
                Mark as premium content
            </Label>
            <DialogFooter>
                <Button type="submit" disabled={pending}>
                    {pending ? "Saving..." : mode === "edit" ? "Save change" : "Create Post"}
                </Button>
            </DialogFooter>
          </form>
        </DialogContent>
    </Dialog>
    </div>
  )
}

export default PostFormDialog
