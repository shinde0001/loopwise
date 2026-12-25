#include <iostream>
#include <string>

// Messages look like 6:BOOK 3 - the length, a colon, then exactly so many bytes.
class LengthReader {
public:
    void feed(const std::string& bytes) { buffer_ += bytes; }

    // 1: a message is in text. 0: not complete yet. -1: the length is wrong.
    int next(std::string& text) {
        text = "";
        return 0;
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
