#include <cerrno>
#include <cstring>
#include <iostream>
#include <string>
#include <thread>
#include <utility>
#include <vector>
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

int main() {
    sockaddr_in address{};
    Socket door = open_door(address);
    std::thread server([&door] {
        Socket line(::accept(door.fd(), nullptr, nullptr));
        std::vector<std::string> parts = {"07:00 07:20 ", "07:40 08:00 ", "08:20"};
        for (const std::string& part : parts) {
            ::write(line.fd(), part.data(), part.size());
        }
    });

    Socket counter(::socket(AF_INET, SOCK_STREAM, 0));
    ::connect(counter.fd(), reinterpret_cast<sockaddr*>(&address), sizeof address);
    std::string all;
    std::string buffer(8, '\0');
    while (true) {
        ssize_t n = ::read(counter.fd(), buffer.data(), buffer.size());
        if (n <= 0) {
            break;
        }
        all.append(buffer, 0, n);
    }
    server.join();
    std::cout << "arrived: " << all.size() << " bytes\n";
    std::cout << all << "\n";
    return 0;
}
