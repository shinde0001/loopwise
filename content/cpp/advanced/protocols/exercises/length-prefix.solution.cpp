#include <iostream>
#include <string>

// Messages look like 6:BOOK 3 - the length, a colon, then exactly so many bytes.
class LengthReader {
public:
    void feed(const std::string& bytes) { buffer_ += bytes; }

    // 1: a message is in text. 0: not complete yet. -1: the length is wrong.
    int next(std::string& text) {
        std::size_t colon = buffer_.find(':');
        if (colon == std::string::npos) {
            return buffer_.size() > 3 ? -1 : 0;
        }
        if (colon == 0 || colon > 3) {
            return -1;
        }
        std::size_t length = 0;
        for (std::size_t i = 0; i < colon; i++) {
            char c = buffer_[i];
            if (c < '0' || c > '9') {
                return -1;
            }
            length = length * 10 + static_cast<std::size_t>(c - '0');
        }
        if (buffer_.size() < colon + 1 + length) {
            return 0;
        }
        text = buffer_.substr(colon + 1, length);
        buffer_.erase(0, colon + 1 + length);
        return 1;
    }

private:
    std::string buffer_;
};

int main() {
    LengthReader reader;
    std::string piece;
    // Each line of input is what one read gave.
    while (std::getline(std::cin, piece)) {
        reader.feed(piece);
        std::string text;
        int r = reader.next(text);
        while (r == 1) {
            std::cout << "[" << text << "]\n";
            r = reader.next(text);
        }
        if (r == -1) {
            std::cout << "ERR bad length\n";
            return 0;
        }
    }
    std::cout << "end\n";
    return 0;
}
