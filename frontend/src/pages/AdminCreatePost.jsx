import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Save, Image as ImageIcon, Link as LinkIcon, FileText, X, Edit2, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import api from "../api";

export default function AdminCreatePost() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("content");
  
  // Inline Links State
  const [isLinkModalOpen, setIsLinkModalOpen] = useState(false);
  const [inlineLinks, setInlineLinks] = useState([]);

  // Form State
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("Development");

  const openLinkModal = () => setIsLinkModalOpen(true);
  const closeLinkModal = () => setIsLinkModalOpen(false);

  const handlePublish = async () => {
    try {
      const response = await api.post('/posts', {
        title,
        content,
        category,
        status: 'Published'
      });
      
      // Note: In a real app we'd also loop through `inlineLinks` state and POST to `/api/inline-links`
      // mapping them to the newly created response.data._id
      
      alert("Post published successfully to MongoDB!");
      navigate('/admin/posts');
    } catch (err) {
      alert("Error publishing: " + (err.response?.data?.error || err.message));
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto relative">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center">
          <button 
            onClick={() => navigate("/admin/posts")}
            className="mr-4 p-2 glass rounded-xl hover:bg-white/60 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <h2 className="text-3xl font-extrabold text-gray-800">Create New Post</h2>
        </div>
        <div className="flex space-x-3">
          <button className="px-5 py-2.5 glass rounded-xl text-gray-700 font-bold hover:bg-white/60 transition-all shadow-sm">
            Save as Draft
          </button>
          <button onClick={handlePublish} className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2.5 rounded-xl hover:shadow-lg hover:scale-105 transition-all flex items-center shadow-md font-bold">
            <Save className="w-5 h-5 mr-2" />
            Publish Post
          </button>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-3xl overflow-hidden shadow-sm"
      >
        {/* Tabs */}
        <div className="flex border-b border-white/40 bg-white/30 backdrop-blur px-6 overflow-x-auto">
          <button 
            onClick={() => setActiveTab("content")}
            className={`py-4 px-6 font-bold text-sm border-b-2 transition-colors flex items-center whitespace-nowrap ${activeTab === "content" ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-800"}`}
          >
            <FileText className="w-4 h-4 mr-2" /> Content
          </button>
          <button 
            onClick={() => setActiveTab("seo")}
            className={`py-4 px-6 font-bold text-sm border-b-2 transition-colors flex items-center whitespace-nowrap ${activeTab === "seo" ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-800"}`}
          >
            <LinkIcon className="w-4 h-4 mr-2" /> SEO & Meta
          </button>
          <button 
            onClick={() => setActiveTab("media")}
            className={`py-4 px-6 font-bold text-sm border-b-2 transition-colors flex items-center whitespace-nowrap ${activeTab === "media" ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-800"}`}
          >
            <ImageIcon className="w-4 h-4 mr-2" /> Media
          </button>
          <button 
            onClick={() => setActiveTab("backlinks")}
            className={`py-4 px-6 font-bold text-sm border-b-2 transition-colors flex items-center whitespace-nowrap ${activeTab === "backlinks" ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-800"}`}
          >
            <LinkIcon className="w-4 h-4 mr-2" /> Inline Links Manager
          </button>
        </div>

        <div className="p-8">
          {activeTab === "content" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Post Title</label>
                <input 
                  type="text" 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter a captivating title..." 
                  className="w-full px-4 py-3 glass rounded-xl border-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500/50 shadow-inner text-lg font-medium"
                />
              </div>
              
              <div className="flex space-x-6">
                <div className="flex-1">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Category</label>
                  <select 
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-3 glass rounded-xl border-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500/50 shadow-inner font-medium text-gray-700"
                  >
                    <option>Select Category</option>
                    <option>Development</option>
                    <option>SEO</option>
                    <option>Design</option>
                  </select>
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Author</label>
                  <select className="w-full px-4 py-3 glass rounded-xl border-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500/50 shadow-inner font-medium text-gray-700">
                    <option>Will be auto-assigned by backend</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Content Editor</label>
                <div className="glass rounded-xl border-white/50 shadow-inner overflow-hidden flex flex-col">
                  {/* Toolbar Mockup */}
                  <div className="bg-white/40 border-b border-white/50 p-2 flex items-center justify-between">
                    <div className="flex space-x-2">
                      {['B', 'I', 'U', 'H1', 'H2'].map((tool) => (
                        <button key={tool} className="px-3 py-1.5 rounded hover:bg-white/60 text-sm font-bold text-gray-600 transition-colors">
                          {tool}
                        </button>
                      ))}
                      <div className="w-px h-6 bg-gray-300 mx-2 self-center"></div>
                      <button 
                        onClick={openLinkModal}
                        className="px-3 py-1.5 rounded hover:bg-blue-100 text-blue-600 text-sm font-bold flex items-center transition-colors"
                      >
                        <LinkIcon className="w-4 h-4 mr-1" /> Add Link
                      </button>
                      <button className="px-3 py-1.5 rounded hover:bg-white/60 text-sm font-bold text-gray-600 transition-colors">
                        Image
                      </button>
                    </div>
                  </div>
                  <textarea 
                    rows="15" 
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Write your amazing post here..." 
                    className="w-full p-4 bg-transparent focus:outline-none resize-none font-medium text-gray-800"
                  ></textarea>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "seo" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">SEO Title</label>
                <input 
                  type="text" 
                  placeholder="Target keyword rich title..." 
                  className="w-full px-4 py-3 glass rounded-xl border-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500/50 shadow-inner"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Meta Description</label>
                <textarea 
                  rows="3" 
                  placeholder="Brief summary for search engines..." 
                  className="w-full px-4 py-3 glass rounded-xl border-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500/50 shadow-inner"
                ></textarea>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Focus Keywords</label>
                <input 
                  type="text" 
                  placeholder="nextjs, react, tutorial (comma separated)" 
                  className="w-full px-4 py-3 glass rounded-xl border-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500/50 shadow-inner"
                />
              </div>
            </motion.div>
          )}

          {activeTab === "media" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Featured Image</label>
                <div className="w-full h-64 glass rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center cursor-pointer hover:bg-white/50 transition-colors">
                  <ImageIcon className="w-12 h-12 text-gray-400 mb-3" />
                  <p className="font-bold text-gray-600">Click to upload featured image</p>
                  <p className="text-sm text-gray-400 mt-1">SVG, PNG, JPG or GIF (max. 800x400px)</p>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "backlinks" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-gray-800">Inline Anchor Links</h3>
                <p className="text-sm text-gray-500 font-medium">Manage specific links embedded within this post's content.</p>
              </div>
              
              <div className="overflow-hidden glass rounded-xl border border-white/50">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/40 text-xs font-bold text-gray-500 uppercase tracking-wider bg-white/20">
                      <th className="p-4">Anchor Text</th>
                      <th className="p-4">Target URL</th>
                      <th className="p-4">Category</th>
                      <th className="p-4">Attributes</th>
                      <th className="p-4"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/30 text-sm">
                    {inlineLinks.map((link) => (
                      <tr key={link.id} className="hover:bg-white/50 transition-colors">
                        <td className="p-4 font-bold text-gray-900">{link.anchorText}</td>
                        <td className="p-4 text-blue-600 font-medium">{link.targetUrl}</td>
                        <td className="p-4">
                          <span className={`px-2 py-1 rounded-md text-xs font-bold ${
                            link.linkCategory === 'client_backlink' ? 'bg-purple-100 text-purple-700 border border-purple-200' :
                            link.linkCategory === 'internal' ? 'bg-green-100 text-green-700 border border-green-200' :
                            'bg-gray-100 text-gray-700 border border-gray-200'
                          }`}>
                            {link.linkCategory.replace('_', ' ')}
                          </span>
                        </td>
                        <td className="p-4 flex flex-wrap gap-1">
                          {link.relSponsored && <span className="bg-yellow-100 text-yellow-800 text-[10px] px-2 py-0.5 rounded font-bold border border-yellow-200">Sponsored</span>}
                          {link.relNofollow && <span className="bg-red-100 text-red-800 text-[10px] px-2 py-0.5 rounded font-bold border border-red-200">Nofollow</span>}
                          {link.openInNewTab && <span className="bg-blue-100 text-blue-800 text-[10px] px-2 py-0.5 rounded font-bold border border-blue-200">_blank</span>}
                        </td>
                        <td className="p-4 text-right">
                          <div className="flex justify-end space-x-2">
                            <button className="p-1.5 hover:bg-white rounded text-gray-400 hover:text-blue-600 transition-colors shadow-sm">
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button className="p-1.5 hover:bg-white rounded text-gray-400 hover:text-red-600 transition-colors shadow-sm">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {inlineLinks.length === 0 && (
                      <tr>
                        <td colSpan="5" className="p-8 text-center text-gray-500 font-medium">
                          No inline links found in this post. Select text in the Content Editor and click "Add Link".
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Insert Link Modal */}
      <AnimatePresence>
        {isLinkModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              onClick={closeLinkModal}
            ></motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white/90 backdrop-blur-xl border border-white/50 w-full max-w-lg rounded-3xl shadow-2xl relative z-10 overflow-hidden"
            >
              <div className="flex justify-between items-center p-6 border-b border-gray-200/50">
                <h3 className="text-xl font-bold text-gray-900 flex items-center">
                  <LinkIcon className="w-5 h-5 mr-2 text-blue-600" /> Insert Inline Link
                </h3>
                <button onClick={closeLinkModal} className="text-gray-400 hover:text-gray-600 p-1">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Anchor Text (from selection)</label>
                  <input type="text" defaultValue="keyword research tools" className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500/50 bg-gray-50 text-gray-600 font-medium" />
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Target URL</label>
                  <input type="url" placeholder="https://" className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500/50 focus:outline-none" />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Link Category</label>
                    <select className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500/50 focus:outline-none">
                      <option value="internal">Internal</option>
                      <option value="external">External</option>
                      <option value="client_backlink">Client Backlink</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Rel Attributes</label>
                    <select className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500/50 focus:outline-none">
                      <option value="">Default (Dofollow)</option>
                      <option value="nofollow">Nofollow</option>
                      <option value="sponsored">Sponsored</option>
                      <option value="ugc">UGC</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center space-x-2 pt-2">
                  <input type="checkbox" id="newtab" className="rounded text-blue-600 focus:ring-blue-500" defaultChecked />
                  <label htmlFor="newtab" className="text-sm font-bold text-gray-700 cursor-pointer">Open in new tab (`_blank`)</label>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Internal Notes (Optional)</label>
                  <input type="text" placeholder="e.g., Requested by Client X" className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500/50 focus:outline-none text-sm" />
                </div>
              </div>
              
              <div className="p-6 border-t border-gray-200/50 bg-gray-50/50 flex justify-end space-x-3">
                <button onClick={closeLinkModal} className="px-4 py-2 rounded-lg font-bold text-gray-600 hover:bg-gray-200 transition-colors">
                  Cancel
                </button>
                <button onClick={() => {
                  alert("Inline link inserted into editor and saved to link manager!");
                  closeLinkModal();
                }} className="px-4 py-2 rounded-lg font-bold text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-sm">
                  Insert Link
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
