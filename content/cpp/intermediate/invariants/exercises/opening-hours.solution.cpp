#include <iostream>
#include <string>

class Opening {
public:
    bool set_open(int hour) {
        if (hour < 0 || hour >= close_) {
            return false;
        }
        open_ = hour;
        return true;
    }
    bool set_close(int hour) {
        if (hour <= open_ || hour > 24) {
            return false;
        }
        close_ = hour;
        return true;
    }
    bool is_open(int hour) const {
        return hour >= open_ && hour < close_;
    }
    int open() const {
        return open_;
    }
    int close() const {
        return close_;
    }

private:
    int open_ = 8;
    int close_ = 17;
};

int main() {
    Opening hours;
    std::string order;
    int hour = 0;
    while (std::cin >> order >> hour) {
        if (order == "ask") {
            std::cout << hour << ": " << (hours.is_open(hour) ? "open" : "closed") << "\n";
            continue;
        }
        bool done = false;
        if (order == "open") {
            done = hours.set_open(hour);
        } else if (order == "close") {
            done = hours.set_close(hour);
        }
        if (done) {
            std::cout << hours.open() << " to " << hours.close() << "\n";
        } else {
            std::cout << "Refused\n";
        }
    }
    return 0;
}
