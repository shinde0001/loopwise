#include <array>
#include <iostream>
#include <sstream>
#include <string>
#include <sys/socket.h>
#include <unistd.h>

class LineReader {
public:
    void feed(const std::string& bytes) { buffer_ += bytes; }
    bool next(std::string& line) {
        std::size_t end = buffer_.find('\n');
        if (end == std::string::npos) {
            return false;
        }
        line = buffer_.substr(0, end);
        buffer_.erase(0, end + 1);
        return true;
    }

private:
    std::string buffer_;
};

std::string answer(const std::string& line, int& free_seats) {
    std::istringstream words(line);
    std::string command;
    words >> command;
    if (command == "FREE") {
        return "FREE " + std::to_string(free_seats);
    }
    int seats = 0;
    if (command != "BOOK" || !(words >> seats) || seats < 1) {
        return "ERR bad order";
    }
    if (seats > free_seats) {
        return "ERR full";
    }
    free_seats -= seats;
    return "OK";
}

int main() {
    std::array<int, 2> ends{};
    ::socketpair(AF_UNIX, SOCK_STREAM, 0, ends.data());
    std::string first = "BOOK 3\nFRE";
    std::string second = "E\nBOOK 9\n";
    ::write(ends[0], first.data(), first.size());
    ::write(ends[0], second.data(), second.size());
    ::close(ends[0]);

    int free_seats = 10;
    LineReader reader;
    std::string buffer(64, '\0');
    ssize_t n = ::read(ends[1], buffer.data(), buffer.size());
    while (n > 0) {
        reader.feed(buffer.substr(0, n));
        std::string line;
        while (reader.next(line)) {
            std::cout << line << " -> " << answer(line, free_seats) << "\n";
        }
        n = ::read(ends[1], buffer.data(), buffer.size());
    }
    ::close(ends[1]);
    return 0;
}
