import { PostProps } from "@/types/types";

const PostCard = (props: PostProps) => {
  return (
    <div className="max-w-md mx-auto bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      {/* Header Section */}
      <div className="p-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xl font-bold truncate">{props.name}</h2>
          <span className="text-sm bg-white/20 px-2 py-1 rounded-full">
            #{props.id}
          </span>
        </div>
        <p className="text-blue-100">@{props.username}</p>
      </div>

      {/* Contact Information */}
      <div className="p-6">
        <div className="space-y-3">
          <div className="flex items-center text-gray-600">
            <svg
              className="w-5 h-5 mr-3 text-blue-500"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
              <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
            </svg>
            <a
              href={`mailto:${props.email}`}
              className="hover:text-blue-500 transition-colors"
            >
              {props.email}
            </a>
          </div>

          <div className="flex items-center text-gray-600">
            <svg
              className="w-5 h-5 mr-3 text-green-500"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
            </svg>
            <a
              href={`tel:${props.phone}`}
              className="hover:text-green-500 transition-colors"
            >
              {props.phone}
            </a>
          </div>

          <div className="flex items-center text-gray-600">
            <svg
              className="w-5 h-5 mr-3 text-purple-500"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M4.083 9h1.946c.089-1.546.383-2.97.837-4.118A6.004 6.004 0 004.083 9zM10 2a8 8 0 100 16 8 8 0 000-16zm0 2c-.076 0-.232.032-.465.262-.238.234-.497.623-.737 1.182-.389.907-.673 2.142-.766 3.556h3.936c-.093-1.414-.377-2.649-.766-3.556-.24-.56-.5-.948-.737-1.182C10.232 4.032 10.076 4 10 4zm3.971 5c-.089-1.546-.383-2.97-.837-4.118A6.004 6.004 0 0115.917 9h-1.946zm-2.003 2H8.032c.093 1.414.377 2.649.766 3.556.24.56.5.948.737 1.182.233.23.389.262.465.262.076 0 .232-.032.465-.262.238-.234.498-.623.737-1.182.389-.907.673-2.142.766-3.556zm1.166 4.118c.454-1.147.748-2.572.837-4.118h1.946a6.004 6.004 0 01-2.783 4.118zm-6.268 0C6.412 13.97 6.118 12.546 6.03 11H4.083a6.004 6.004 0 002.783 4.118z"
                clipRule="evenodd"
              />
            </svg>
            <a
              href={`https://${props.website}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-purple-500 transition-colors"
            >
              {props.website}
            </a>
          </div>
        </div>

        {/* Address Section */}
        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
          <h3 className="font-semibold text-gray-800 mb-2 flex items-center">
            <svg
              className="w-4 h-4 mr-2 text-red-500"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                clipRule="evenodd"
              />
            </svg>
            Address
          </h3>
          <p className="text-sm text-gray-600">
            {props.address.street}, {props.address.suite}
            <br />
            {props.address.city}, {props.address.zipcode}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            📍 Lat: {props.address.geo.lat}, Lng: {props.address.geo.lng}
          </p>
        </div>

        {/* Company Section */}
        <div className="mt-4 p-4 bg-blue-50 rounded-lg">
          <h3 className="font-semibold text-gray-800 mb-2 flex items-center">
            <svg
              className="w-4 h-4 mr-2 text-blue-600"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h11-2zm2 4h-2v2h2V9z"
                clipRule="evenodd"
              />
            </svg>
            Company
          </h3>
          <p className="font-medium text-blue-700">{props.company.name}</p>
          <p className="text-sm text-blue-600 mt-1 italic">
            {props.company.catchPhrase}
          </p>
          <p className="text-xs text-blue-500 mt-1">{props.company.bs}</p>
        </div>
      </div>
    </div>
  );
};

export default PostCard;