#include <iostream>
#include <stdexcept>

class Seconds {
public:
    explicit Seconds(int value) : value_(value) {
        if (value <= 0) {
            throw std::invalid_argument("a time must be more than 0 seconds");
        }
    }
    int value() const { return value_; }

private:
    int value_ = 1;
};

int main() {
    try {
        Seconds ok(150);
        std::cout << "ok: " << ok.value() << "\n";
        Seconds bad(0);
        std::cout << "never printed\n";
    } catch (const std::invalid_argument& e) {
        std::cout << "refused: " << e.what() << "\n";
    }
    return 0;
}
