#include <iostream>
#include <string>
#include <vector>

template <typename T>
class Shelf {
public:
    void put(const T& item) { items_.push_back(item); }
    bool has(const T& item) const {
        for (const T& i : items_) {
            if (i == item) {
                return true;
            }
        }
        return false;
    }
    std::size_t count() const { return items_.size(); }

private:
    std::vector<T> items_;
};

int main() {
    Shelf<std::string> tools;
    tools.put("rope");
    tools.put("radio");
    Shelf<int> keys;
    keys.put(3);
    std::cout << tools.count() << " " << tools.has("radio") << " " << keys.has(4) << "\n";
    return 0;
}
