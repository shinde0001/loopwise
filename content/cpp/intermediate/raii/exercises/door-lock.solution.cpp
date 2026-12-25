#include <iostream>

class DoorLock {
public:
    explicit DoorLock(int cabin) : cabin_(cabin) {
        std::cout << "Cabin " << cabin_ << ": doors locked\n";
    }
    ~DoorLock() {
        std::cout << "Cabin " << cabin_ << ": doors unlocked\n";
    }
    DoorLock(const DoorLock&) = delete;
    DoorLock& operator=(const DoorLock&) = delete;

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
