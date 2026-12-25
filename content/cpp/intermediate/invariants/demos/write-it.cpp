#include <cassert>
#include <iostream>

class Opening {
public:
    Opening(int open, int close) : open_(open), close_(close) {
        assert(0 <= open_ && open_ < close_ && close_ <= 24);
    }

    bool is_open(int hour) const {
        return hour >= open_ && hour < close_;
    }
    bool close_later(int hours) {
        if (hours < 1 || close_ + hours > 24) {
            return false;
        }
        close_ += hours;
        return true;
    }

private:
    int open_ = 0;
    int close_ = 24;
};

int main() {
    Opening summer(8, 17);
    summer.close_later(2);
    summer.close_later(10);
    std::cout << "At 18: " << (summer.is_open(18) ? "open" : "closed") << "\n";
    return 0;
}
