#include <iostream>
#include <string>

class LineReader {
public:
    void feed(const std::string& bytes) { buffer_ += bytes; }

    // Gives the next complete line without its end mark, and removes it from the buffer.
    bool next(std::string& line) {
        std::size_t end = buffer_.find('\n');
        if (end == std::string::npos) {
            return false;
        }
        line = buffer_.substr(0, end);
        buffer_.erase(0, end + 1);
        return true;
    }

    std::size_t waiting() const { return buffer_.size(); }

private:
    std::string buffer_;
};

int main() {
    LineReader reader;
    std::string piece;
    // Each line of input is what one read gave. A | stands for the end mark of a message.
    while (std::getline(std::cin, piece)) {
        for (char& c : piece) {
            if (c == '|') {
                c = '\n';
            }
        }
        reader.feed(piece);
        std::string message;
        while (reader.next(message)) {
            std::cout << "[" << message << "]\n";
        }
    }
    std::cout << "waiting: " << reader.waiting() << " bytes\n";
    return 0;
}
