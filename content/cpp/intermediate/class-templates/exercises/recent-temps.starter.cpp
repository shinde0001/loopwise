#include <iostream>
#include <string>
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
    int newest() const { return items_.back(); }
    std::size_t size() const { return items_.size(); }

private:
    std::size_t limit_ = 0;
    std::vector<int> items_;
};

int main() {
    RecentWind wind(3);
    std::string kind = "";
    while (std::cin >> kind) {
        if (kind == "wind") {
            int value = 0;
            std::cin >> value;
            wind.add(value);
        } else if (kind == "temp") {
            double value = 0;
            std::cin >> value;
        }
    }
    std::cout << "wind: " << wind.size() << " values";
    if (wind.size() > 0) {
        std::cout << ", newest " << wind.newest();
    }
    std::cout << "\n";
    std::cout << "temp: 0 values\n";
    return 0;
}
