#include <iostream>

class DoorLock {
public:
    explicit DoorLock(int cabin) : cabin_(cabin) {
        std::cout << "Cabin " << cabin_ << ": doors locked\n";
    }

private:
    int cabin_ = 0;
};

int main() {
    int n = 0;
    while (std::cin >> n) {
        DoorLock lock(n);
        std::cout << "Cabin " << n << " travels\n";
    }
    return 0;
}
