#include <iostream>
#include <vector>

class RecentWind {
public:
    explicit RecentWind(std::size_t limit) : limit_(limit) {}
    void add(int value) {
        items_.push_back(value);
        if (items_.size() > limit_) {
            items_.erase(items_.begin());
        }
    }
    std::size_t size() const { return items_.size(); }

private:
    std::size_t limit_ = 0;
    std::vector<int> items_;
};

class RecentTemperatures {
public:
    explicit RecentTemperatures(std::size_t limit) : limit_(limit) {}
    void add(double value) {
        if (items_.size() > limit_) {
            items_.erase(items_.begin());
        }
        items_.push_back(value);
    }
    std::size_t size() const { return items_.size(); }

private:
    std::size_t limit_ = 0;
    std::vector<double> items_;
};

int main() {
    RecentWind wind(3);
    RecentTemperatures temperatures(3);
    for (int i = 0; i < 6; i++) {
        wind.add(30 + i);
        temperatures.add(-2.5 - i);
    }
    std::cout << "wind: " << wind.size() << " values\n";
    std::cout << "temperatures: " << temperatures.size() << " values\n";
    return 0;
}
