import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Send, MoreVertical, Image as ImageIcon } from "lucide-react";

const contacts = [
    { id: 1, name: "Ali Raza", lastMsg: "When can you pick it up?", time: "2m ago", active: true },
    { id: 2, name: "PhotoGear Shop", lastMsg: "Please check the battery.", time: "1h ago", active: false },
    { id: 3, name: "Support Agent", lastMsg: "Ticket #1042 resolved.", time: "1d ago", active: false },
];

const messages = [
    { id: 1, sender: "them", text: "Hi! Is the Canon EOS R5 still available for next Tuesday?", time: "10:30 AM" },
    { id: 2, sender: "me", text: "Yes it is! You can book it directly through the page.", time: "10:35 AM" },
    { id: 3, sender: "them", text: "Great, thanks. Does it come with an SD card?", time: "10:36 AM" },
];

const UserChat = () => {
    return (
        <div className="container mx-auto px-4 py-8 h-[calc(100vh-100px)] animate-fade-in">
            <h1 className="text-3xl font-bold font-heading text-neutral-900 mb-6">Messages</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 h-[600px] border rounded-xl overflow-hidden bg-white shadow-sm ring-1 ring-slate-200">

                {/* Contact List */}
                <div className="col-span-1 border-r bg-slate-50/50 flex flex-col">
                    <div className="p-4 border-b">
                        <Input placeholder="Search messages..." />
                    </div>
                    <div className="flex-1 overflow-y-auto">
                        {contacts.map((contact) => (
                            <div key={contact.id} className={`p-4 hover:bg-white cursor-pointer border-b border-transparent hover:border-slate-100 transition-colors ${contact.id === 1 ? 'bg-white border-l-4 border-l-primary' : ''}`}>
                                <div className="flex items-center gap-3">
                                    <div className="relative">
                                        <Avatar>
                                            <AvatarFallback>{contact.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        {contact.active && <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-baseline mb-0.5">
                                            <h4 className="font-semibold text-sm truncate">{contact.name}</h4>
                                            <span className="text-xs text-slate-400 whitespace-nowrap">{contact.time}</span>
                                        </div>
                                        <p className="text-xs text-slate-500 truncate">{contact.lastMsg}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Chat Area */}
                <div className="md:col-span-2 lg:col-span-3 flex flex-col bg-white">
                    {/* Chat Header */}
                    <div className="p-4 border-b flex justify-between items-center h-16">
                        <div className="flex items-center gap-3">
                            <Avatar className="h-8 w-8">
                                <AvatarFallback>AR</AvatarFallback>
                            </Avatar>
                            <div>
                                <h4 className="font-semibold text-sm">Ali Raza</h4>
                                <p className="text-xs text-slate-500 flex items-center gap-1">
                                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> Online
                                </p>
                            </div>
                        </div>
                        <Button variant="ghost" size="icon"><MoreVertical size={18} /></Button>
                    </div>

                    {/* Chat Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/30">
                        {messages.map((msg) => (
                            <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm ${msg.sender === 'me'
                                        ? 'bg-primary text-primary-foreground rounded-tr-none'
                                        : 'bg-white border shadow-sm rounded-tl-none text-slate-800'
                                    }`}>
                                    <p>{msg.text}</p>
                                    <p className={`text-[10px] mt-1 text-right ${msg.sender === 'me' ? 'text-primary-foreground/70' : 'text-slate-400'}`}>{msg.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Chat Input */}
                    <div className="p-4 border-t bg-white">
                        <div className="flex items-center gap-2">
                            <Button variant="ghost" size="icon" className="text-slate-400 hover:text-slate-600">
                                <ImageIcon size={20} />
                            </Button>
                            <Input placeholder="Type your message..." className="flex-1 border-slate-200 focus-visible:ring-primary/20" />
                            <Button size="icon" className="text-white hover:opacity-90 transition-opacity">
                                <Send size={18} />
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserChat;
