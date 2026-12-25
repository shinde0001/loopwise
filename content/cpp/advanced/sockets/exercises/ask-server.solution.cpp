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

// The booking server. It answers every message until the counter hangs up.
void serve(const Socket& door) {
    Socket line(::accept(door.fd(), nullptr, nullptr));
    std::string buffer(64, '\0');
    while (true) {
        ssize_t n = ::read(line.fd(), buffer.data(), buffer.size());
        if (n <= 0) {
            return;
        }
        std::string lift = buffer.substr(0, n);
        std::string answer = "lift " + lift + ": unknown";
        if (lift == "1") {
            answer = "lift 1: 6 seats free";
        } else if (lift == "2") {
            answer = "lift 2: full";
        } else if (lift == "3") {
            answer = "lift 3: 12 seats free";
        }
        ::write(line.fd(), answer.data(), answer.size());
    }
}

// Sends text to the server and gives back its answer.
std::string ask(const Socket& counter, const std::string& text) {
    ::write(counter.fd(), text.data(), text.size());
    std::string answer(64, '\0');
    ssize_t n = ::read(counter.fd(), answer.data(), answer.size());
    answer.resize(n > 0 ? n : 0);
    return answer;
}

int main() {
    sockaddr_in address{};
    Socket door = open_door(address);
    std::thread server(serve, std::cref(door));
    {
        Socket counter(::socket(AF_INET, SOCK_STREAM, 0));
        ::connect(counter.fd(), reinterpret_cast<sockaddr*>(&address), sizeof address);
        std::string lift;
        while (std::cin >> lift) {
            std::cout << ask(counter, lift) << "\n";
        }
    }   // the counter hangs up here, so serve can end
    server.join();
    return 0;
}
