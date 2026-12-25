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
    int number() const {
        return number_;
    }

private:
    std::string cabin_;
    int number_ = -1;
};

int main() {
    std::string name;
    while (std::cin >> name) {
        Channel radio(name);
        Channel spare = radio;
        std::cout << name << ": radio " << radio.number() << ", spare " << spare.number() << "\n";
    }
    return 0;
}
