import { useState } from "react";
import { Send, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const ChatWindow = () => {
    const [messages, setMessages] = useState([
        { id: 1, text: "Hi, is this camera available for the weekend?", sender: "me" },
        { id: 2, text: "Yes! It is properly charged and ready.", sender: "other" },
    ]);
    const [input, setInput] = useState("");

    const send = () => {
        if (!input.trim()) return;
        setMessages([...messages, { id: Date.now(), text: input, sender: "me" }]);
        setInput("");
    };

    return (
        <div className="flex flex-col h-[400px] border border-border rounded-xl bg-card overflow-hidden">
            <div className="p-3 border-b border-border bg-secondary/10 flex items-center gap-2">
                <Avatar className="h-8 w-8">
                    <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <span className="font-semibold text-sm">John Doe</span>
            </div>

            <ScrollArea className="flex-1 p-4">
                <div className="flex flex-col gap-3">
                    {messages.map((m) => (
                        <div key={m.id} className={`max-w-[80%] p-3 rounded-lg text-sm ${m.sender === 'me' ? 'bg-primary text-primary-foreground self-end' : 'bg-muted self-start'}`}>
                            {m.text}
                        </div>
                    ))}
                </div>
            </ScrollArea>

            <div className="p-3 border-t border-border flex gap-2">
                <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type a message..."
                    onKeyDown={(e) => e.key === "Enter" && send()}
                />
                <Button size="icon" onClick={send}>
                    <Send className="w-4 h-4" />
                </Button>
            </div>
        </div>
    );
};

export default ChatWindow;
