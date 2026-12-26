use std::collections::HashMap;

fn main() {
    let trips = vec![("Ash Bay", "Lena"), ("Old Mill", "Omar"), ("Ash Bay", "Yuki")];
    let mut groups: HashMap<&str, Vec<&str>> = HashMap::new();
    for (port, name) in &trips {
        if groups.contains_key(port) {
            groups.get_mut(port).unwrap().push(name);
        } else {
            groups.insert(port, vec![name]);
        }
    }
    println!("{:?} {:?}", groups["Ash Bay"], groups["Old Mill"]);
}
