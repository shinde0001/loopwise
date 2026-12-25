#include <iostream>

class WindMeter {
public:
    bool add(int speed) {
        if (speed < 0 || speed > 200) {
            return false;
        }
        total_ += speed;
        count_++;
        if (count_ == 1 || speed > highest_) {
            highest_ = speed;
        }
        return true;
    }
    int count() {
        return count_;
    }
    int highest() {
        return highest_;
    }
    int average() {
        if (count_ == 0) {
            return 0;
        }
        return total_ / count_;
    }

private:
    int total_ = 0;
    int count_ = 0;
    int highest_ = 0;
};

int main() {
    WindMeter meter;
    int speed = 0;
    while (std::cin >> speed) {
        if (!meter.add(speed)) {
            std::cout << "Ignored: " << speed << "\n";
        }
    }
    if (meter.count() == 0) {
        std::cout << "No measurements\n";
    } else {
        std::cout << "Count: " << meter.count() << ", highest: " << meter.highest() << ", average: " << meter.average() << "\n";
    }
    return 0;
}
