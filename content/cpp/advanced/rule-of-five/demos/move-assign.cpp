#include <iostream>
#include <string>
#include <vector>

namespace hub {
std::vector<bool> used(3, false);
int open() {
    for (int n = 0; n < 3; ++n) {
        if (!used[n]) {
            used[n] = true;
            std::cout << "hub: open " << n << "\n";
            return n;
        }
    }
    return -1;
}
void close(int n) {
    std::cout << (used[n] ? "hub: close " : "hub: ALREADY CLOSED ") << n << "\n";
    used[n] = false;
}
}

class Channel {
public:
    explicit Channel(std::string cabin) : cabin_(cabin), number_(hub::open()) {}
    ~Channel() {
        if (number_ != -1) {
            hub::close(number_);
        }
    }
    Channel(const Channel& other) : cabin_(other.cabin_), number_(hub::open()) {}
    Channel& operator=(const Channel& other) {
        cabin_ = other.cabin_;
        return *this;
    }
    Channel(Channel&& other) noexcept : cabin_(std::move(other.cabin_)), number_(other.number_) {
        other.number_ = -1;
    }
    Channel& operator=(Channel&& other) noexcept {
        if (this != &other) {
            if (number_ != -1) {
                hub::close(number_);
            }
            number_ = other.number_;
            other.number_ = -1;
            cabin_ = std::move(other.cabin_);
        }
        return *this;
    }
    int number() const {
        return number_;
    }

private:
    std::string cabin_;
    int number_ = -1;
};

int main() {
    Channel a("cabin 1");
    Channel b("cabin 2");
    b = std::move(a);
    std::cout << "a on " << a.number() << ", b on " << b.number() << "\n";
    return 0;
}
