import banner from '../../assets/home-banner.jpg'

export default function GridShape() {
  return (
    <>
      <div className="absolute -z-10 w-full h-full">
        <img 
          className="w-full h-full object-cover" 
          src={banner} 
          alt="grid" 
        />
      </div>

      <div className="absolute flex justify-center items-center -z-10 w-full h-full">
        <img 
          className="w-full h-full object-cover" 
          src={banner} 
          alt="grid"  
        />
      </div>
    </>
  );
}
