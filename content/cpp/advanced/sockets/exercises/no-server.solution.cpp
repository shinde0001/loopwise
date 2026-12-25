#include <cerrno>
#include <cstring>
#include <iostream>
#include <stdexcept>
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

// Opens a door on 127.0.0.1. The system chooses the port and writes it into address.
Socket open_door(sockaddr_in& address) {
    Socket door(::socket(AF_INET, SOCK_STREAM, 0));
    address = sockaddr_in{};
    address.sin_family = AF_INET;
    address.sin_addr.s_addr = htonl(INADDR_LOOPBACK);
    auto* general = reinterpret_cast<sockaddr*>(&address);
    ::bind(door.fd(), general, sizeof address);
    ::listen(door.fd(), 8);
    socklen_t size = sizeof address;
    ::getsockname(door.fd(), general, &size);
    return door;
}

// Connects to the address. Throws std::runtime_error if that does not work.
Socket connect_to(const sockaddr_in& address) {
    Socket s(::socket(AF_INET, SOCK_STREAM, 0));
    if (s.fd() < 0) {
        throw std::runtime_error(std::string("socket: ") + std::strerror(errno));
    }
    if (::connect(s.fd(), reinterpret_cast<const sockaddr*>(&address), sizeof address) < 0) {
        throw std::runtime_error(std::string("connect: ") + std::strerror(errno));
    }
    return s;
}

int main() {
    sockaddr_in open{};
    Socket door = open_door(open);
    sockaddr_in closed{};
    {
        Socket other = open_door(closed);
    }   // nobody listens at this port any more

    for (const sockaddr_in& address : {closed, open}) {
        try {
            Socket counter = connect_to(address);
            std::cout << "connected\n";
        } catch (const std::runtime_error& e) {
            std::cout << e.what() << "\n";
        }
    }
    return 0;
}
