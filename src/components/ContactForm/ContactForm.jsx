import { useState } from "react";

const ContactForm = ({ formData }) => {
  const [formDataState, setFormDataState] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormDataState((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    console.log("Contact form submitted:", formDataState);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-purple-500/20 bg-black/20 p-5 backdrop-blur-sm sm:p-7"
    >
      {/* Name */}
      <div>
        <label
          htmlFor="name"
          className="mb-2 block text-sm font-medium text-gray-300"
        >
          {formData.nameLabel}
        </label>

        <input
          id="name"
          name="name"
          type="text"
          value={formDataState.name}
          onChange={handleChange}
          placeholder="Enter your name"
          className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-purple-400/50 focus:ring-1 focus:ring-purple-400/30"
          required
        />
      </div>

      {/* Email */}
      <div className="mt-5">
        <label
          htmlFor="email"
          className="mb-2 block text-sm font-medium text-gray-300"
        >
          {formData.emailLabel}
        </label>

        <input
          id="email"
          name="email"
          type="email"
          value={formDataState.email}
          onChange={handleChange}
          placeholder="Enter your email"
          className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-purple-400/50 focus:ring-1 focus:ring-purple-400/30"
          required
        />
      </div>

      {/* Message */}
      <div className="mt-5">
        <label
          htmlFor="message"
          className="mb-2 block text-sm font-medium text-gray-300"
        >
          {formData.messageLabel}
        </label>

        <textarea
          id="message"
          name="message"
          rows="5"
          value={formDataState.message}
          onChange={handleChange}
          placeholder="Write your message..."
          className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-purple-400/50 focus:ring-1 focus:ring-purple-400/30"
          required
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="mt-6 w-full rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 px-6 py-3 font-medium text-white transition hover:scale-[1.02] hover:shadow-lg hover:shadow-purple-500/20"
      >
        {formData.buttonLabel}
      </button>
    </form>
  );
};

export default ContactForm;