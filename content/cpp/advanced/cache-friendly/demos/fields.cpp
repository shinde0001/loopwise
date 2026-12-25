#include <algorithm>
#include <deque>
#include <iostream>
#include <vector>

// A model of a small cache: it keeps the lines that were used last, at most `capacity` of them.
class CacheModel {
public:
    CacheModel(std::size_t capacity, std::size_t line_bytes) : capacity_(capacity), line_bytes_(line_bytes) {}

    void touch(std::size_t address) {
        std::size_t line = address / line_bytes_;
        auto found = std::find(lines_.begin(), lines_.end(), line);
        if (found != lines_.end()) {
            lines_.erase(found);
        } else {
            misses_++;
            if (lines_.size() == capacity_) {
                lines_.pop_front();
            }
        }
        lines_.push_back(line);
    }
    int misses() const { return misses_; }

private:
    std::size_t capacity_ = 0;
    std::size_t line_bytes_ = 0;
    std::deque<std::size_t> lines_;
    int misses_ = 0;
};

int main() {
    const std::size_t booking_bytes = 64;   // id, name, lift, seats and more: 64 bytes in all
    const std::size_t seats_at = 12;        // the place of seats inside one booking

    CacheModel whole(8, 64);
    for (std::size_t i = 0; i < 1000; i++) {
        whole.touch(i * booking_bytes + seats_at);
    }
    CacheModel apart(8, 64);
    for (std::size_t i = 0; i < 1000; i++) {
        apart.touch(i * sizeof(int));       // only the seats, in a vector of their own
    }
    std::cout << "seats inside whole bookings: " << whole.misses() << " misses\n";
    std::cout << "seats in a vector of their own: " << apart.misses() << " misses\n";
    return 0;
}
