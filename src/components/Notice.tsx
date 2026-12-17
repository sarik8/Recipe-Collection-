interface NoticeProps {
  message: string;
}

function Notice({ message }: NoticeProps) {
  return (
    <p className="notice" role="status">
      {message}
    </p>
  );
}

export default Notice;