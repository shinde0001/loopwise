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

// The server sends the departures of the day in small pieces, then hangs up.
void send_timetable(const Socket& door, int departures) {
    Socket line(::accept(door.fd(), nullptr, nullptr));
    for (int i = 0; i < departures; i++) {
        std::string piece = "departure " + std::to_string(i + 1) + "\n";
        ::write(line.fd(), piece.data(), piece.size());
    }
}

// Reads everything until the other side hangs up.
std::string read_all(const Socket& s) {
    std::string all;
    std::string buffer(16, '\0');
    while (true) {
        ssize_t n = ::read(s.fd(), buffer.data(), buffer.size());
        if (n <= 0) {
            break;
        }
        all.append(buffer, 0, n);
    }
    return all;
}

int main() {
    int departures = 0;
    std::cin >> departures;
    sockaddr_in address{};
    Socket door = open_door(address);
    std::thread server(send_timetable, std::cref(door), departures);
    Socket counter(::socket(AF_INET, SOCK_STREAM, 0));
    ::connect(counter.fd(), reinterpret_cast<sockaddr*>(&address), sizeof address);
    std::string all = read_all(counter);
    server.join();
    int lines = 0;
    for (char c : all) {
        if (c == '\n') {
            lines++;
        }
    }
    std::cout << "bytes: " << all.size() << "\n";
    std::cout << "lines: " << lines << "\n";
    return 0;
}
