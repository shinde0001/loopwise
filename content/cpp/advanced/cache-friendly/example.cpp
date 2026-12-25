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
    const std::size_t size = 64;
    std::vector<int> grid(size * size, 1);

    CacheModel by_rows(8, 64);
    long long sum_rows = 0;
    for (std::size_t row = 0; row < size; row++) {
        for (std::size_t col = 0; col < size; col++) {
            sum_rows += grid[row * size + col];
            by_rows.touch((row * size + col) * sizeof(int));
        }
    }

    CacheModel by_cols(8, 64);
    long long sum_cols = 0;
    for (std::size_t col = 0; col < size; col++) {
        for (std::size_t row = 0; row < size; row++) {
            sum_cols += grid[row * size + col];
            by_cols.touch((row * size + col) * sizeof(int));
        }
    }

    std::cout << "rows:    sum " << sum_rows << ", " << by_rows.misses() << " misses\n";
    std::cout << "columns: sum " << sum_cols << ", " << by_cols.misses() << " misses\n";
    return 0;
}
