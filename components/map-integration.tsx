const MapIntegration = () => {
    return (
      <div className="relative h-full w-full overflow-hidden">
        <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d45441.20640598408!2d81.62462081117653!3d21.241722743249362!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1755763130998!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          className="absolute inset-0"></iframe>
      </div>
    );
  };
  
  export default MapIntegration;
  