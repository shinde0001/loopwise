#include <array>
#include <iostream>
#include <string>
#include <sys/socket.h>
#include <unistd.h>

int main() {
    std::array<int, 2> ends{};
    ::socketpair(AF_UNIX, SOCK_STREAM, 0, ends.data());
    std::string first = "book 4";
    std::string second = "book 2";
    ::write(ends[0], first.data(), first.size());
    ::write(ends[0], second.data(), second.size());

    // The server believes: one read is one order.
    std::string buffer(64, '\0');
    ssize_t n = ::read(ends[1], buffer.data(), buffer.size());
    std::cout << "server heard: " << buffer.substr(0, n > 0 ? n : 0) << "\n";
    ::close(ends[0]);
    ::close(ends[1]);
    return 0;
}
