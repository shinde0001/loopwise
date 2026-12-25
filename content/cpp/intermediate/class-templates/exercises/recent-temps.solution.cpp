#include <iostream>
#include <string>
#include <vector>

template <typename T>
class Recent {
public:
    explicit Recent(std::size_t limit) : limit_(limit) {}

    void add(const T& value) {
        items_.push_back(value);
        if (items_.size() > limit_) {
            items_.erase(items_.begin());
        }
    }
    const T& newest() const { return items_.back(); }
    std::size_t size() const { return items_.size(); }

private:
    std::size_t limit_ = 0;
    std::vector<T> items_;
};

int main() {
    Recent<int> wind(3);
    Recent<double> temp(3);
    std::string kind = "";
    while (std::cin >> kind) {
        if (kind == "wind") {
            int value = 0;
            std::cin >> value;
            wind.add(value);
        } else if (kind == "temp") {
            double value = 0;
            std::cin >> value;
            temp.add(value);
        }
    }
    std::cout << "wind: " << wind.size() << " values";
    if (wind.size() > 0) {
        std::cout << ", newest " << wind.newest();
    }
    std::cout << "\n";
    std::cout << "temp: " << temp.size() << " values";
    if (temp.size() > 0) {
        std::cout << ", newest " << temp.newest();
    }
    std::cout << "\n";
    return 0;
}
