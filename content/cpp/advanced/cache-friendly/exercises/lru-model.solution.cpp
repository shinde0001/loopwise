#include <algorithm>
#include <deque>
#include <iostream>
#include <vector>

// A model of a small cache: it keeps the lines that were used last, at most `capacity` of them.
class CacheModel {
public:
    CacheModel(std::size_t capacity, std::size_t line_bytes) : capacity_(capacity), line_bytes_(line_bytes) {}

    // Counts a miss if the line of this address is not among the kept lines.
    // Then the line becomes the one used last. When more than `capacity` lines are kept, the oldest one goes.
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
    std::size_t capacity = 0;
    std::size_t line_bytes = 0;
    std::cin >> capacity >> line_bytes;
    CacheModel cache(capacity, line_bytes);
    std::size_t address = 0;
    int reads = 0;
    // Then the customer types the addresses that the program reads, one after the other.
    while (std::cin >> address) {
        cache.touch(address);
        reads++;
    }
    std::cout << "misses: " << cache.misses() << " of " << reads << "\n";
    return 0;
}
