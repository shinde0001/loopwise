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

// Adds up all values, and tells the model about every place that is read.
long long total(const std::vector<int>& wind, std::size_t stations, std::size_t sensors, CacheModel& cache) {
    long long sum = 0;
    for (std::size_t k = 0; k < sensors; k++) {
        for (std::size_t s = 0; s < stations; s++) {
            sum += wind[s * sensors + k];
            cache.touch((s * sensors + k) * sizeof(int));
        }
    }
    return sum;
}

int main() {
    std::size_t stations = 0;
    std::size_t sensors = 0;
    std::cin >> stations >> sensors;
    // One row for each station, one column for each sensor.
    std::vector<int> wind(stations * sensors, 0);
    for (std::size_t i = 0; i < wind.size(); i++) {
        wind[i] = static_cast<int>(i % 10);
    }
    CacheModel cache(8, 64);
    std::cout << "total: " << total(wind, stations, sensors, cache) << "\n";
    std::cout << "misses: " << cache.misses() << "\n";
    return 0;
}
