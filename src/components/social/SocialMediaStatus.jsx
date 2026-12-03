
function SocialMediaStatus({ status }) {
  const styles = {
    Published: "bg-green-100 text-green-700",
    Scheduled: "bg-blue-100 text-blue-700",
    Pending: "bg-yellow-100 text-yellow-700",
    Failed: "bg-red-100 text-red-700",
  };

  return (
    <span
      className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
        styles[status] || "bg-gray-100 text-gray-700"
      }`}
    >
      {status || "Pending"}
    </span>
  );
}

export default SocialMediaStatus;
