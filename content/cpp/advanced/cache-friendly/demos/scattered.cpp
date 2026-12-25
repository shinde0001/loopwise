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
    CacheModel near(8, 64);
    CacheModel far(8, 64);
    for (std::size_t i = 0; i < 1000; i++) {
        near.touch(i * 16);     // nodes of 16 bytes, side by side, as in a vector
        far.touch(i * 4096);    // nodes of 16 bytes, spread over the memory, as in a list
    }
    std::cout << "side by side: " << near.misses() << " misses for 1000 nodes\n";
    std::cout << "spread out:   " << far.misses() << " misses for 1000 nodes\n";
    return 0;
}
