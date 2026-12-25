#include <iostream>
#include <string>
#include <vector>

template <typename T>
class History {
public:
    explicit History(std::size_t limit) : limit_(limit) {}
    void add(T value) {
        if (values_.size() == limit_) {
            values_.erase(values_.begin());
        }
        values_.push_back(value);
    }
    std::string latest_text() const { return std::to_string(values_.back()); }

private:
    std::size_t limit_ = 0;
    std::vector<T> values_;
};

int main() {
    History<int> wind(3);
    for (int w : {40, 55, 62, 48}) {
        wind.add(w);
    }
    History<bool> door(1);
    door.add(true);
    std::cout << "Wind: " << wind.latest_text() << "\n";
    std::cout << "Door: " << door.latest_text() << "\n";
    return 0;
}
