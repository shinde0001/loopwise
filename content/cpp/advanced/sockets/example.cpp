#include <iostream>
#include <string>
#include <thread>
#include <utility>
#include <arpa/inet.h>
#include <sys/socket.h>
#include <unistd.h>

class Socket {
public:
    explicit Socket(int fd) : fd_(fd) {}
    ~Socket() { if (fd_ >= 0) ::close(fd_); }
    Socket(Socket&& other) noexcept : fd_(std::exchange(other.fd_, -1)) {}
    Socket& operator=(Socket&& other) noexcept {
        std::swap(fd_, other.fd_);
        return *this;
    }
    int fd() const { return fd_; }

private:
    int fd_ = -1;
};

int main() {
    Socket door(::socket(AF_INET, SOCK_STREAM, 0));
    sockaddr_in address{};
    address.sin_family = AF_INET;
    address.sin_addr.s_addr = htonl(INADDR_LOOPBACK);
    auto* general = reinterpret_cast<sockaddr*>(&address);
    ::bind(door.fd(), general, sizeof address);
    ::listen(door.fd(), 8);
    socklen_t size = sizeof address;
    ::getsockname(door.fd(), general, &size);

    std::string heard;
    std::thread server([&door, &heard] {
        Socket line(::accept(door.fd(), nullptr, nullptr));
        std::string buffer(64, '\0');
        ssize_t n = ::read(line.fd(), buffer.data(), buffer.size());
        heard = buffer.substr(0, n > 0 ? n : 0);
        std::string answer = "seat 12";
        ::write(line.fd(), answer.data(), answer.size());
    });

    Socket counter(::socket(AF_INET, SOCK_STREAM, 0));
    ::connect(counter.fd(), general, sizeof address);
    std::string order = "book lift 4";
    ::write(counter.fd(), order.data(), order.size());
    std::string reply(64, '\0');
    ssize_t n = ::read(counter.fd(), reply.data(), reply.size());
    reply.resize(n > 0 ? n : 0);
    server.join();
    std::cout << "server heard: " << heard << "\n";
    std::cout << "counter heard: " << reply << "\n";
    return 0;
}
