#include <deque>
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
    int number() const {
        return number_;
    }

private:
    std::string cabin_;
    int number_ = -1;
};

int main() {
    std::deque<Channel> radios;
    std::string name;
    while (std::cin >> name) {
        radios.push_back(Channel(name));
    }
    std::cout << "radios: " << radios.size() << "\n";
    return 0;
}
