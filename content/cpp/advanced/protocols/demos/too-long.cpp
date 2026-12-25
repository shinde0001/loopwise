#include <iostream>
#include <string>

class LineReader {
public:
    // Gives false when the other side sends too much without an end mark.
    bool feed(const std::string& bytes) {
        buffer_ += bytes;
        return buffer_.find('\n') != std::string::npos || buffer_.size() <= max_line_;
    }

private:
    std::string buffer_;
    std::size_t max_line_ = 100;
};

int main() {
    LineReader reader;
    std::string piece(64, 'x');
    for (int i = 1; i <= 5; i++) {
        if (!reader.feed(piece)) {
            std::cout << "piece " << i << ": ERR too long, the line is closed\n";
            return 0;
        }
        std::cout << "piece " << i << ": still waiting for the end mark\n";
    }
    return 0;
}
