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
    wind.add(30);
    wind.add(45);
    wind.add(52);
    wind.add(61);
    Recent<std::string> messages(3);
    messages.add("door 3 slow");
    messages.add("all clear");
    std::cout << wind.size() << " values, newest " << wind.newest() << "\n";
    std::cout << messages.size() << " messages, newest " << messages.newest() << "\n";
    return 0;
}
