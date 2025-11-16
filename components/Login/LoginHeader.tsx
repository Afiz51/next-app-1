const LoginHeader = () => {
  return (
    <main className="p-3 sticky bg-black flex justify-between text-white">
      <div>Logo</div>
      <div>
        <ul className="flex gap-3">
          <li>Home</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
      </div>
    </main>
  );
};

export default LoginHeader;
