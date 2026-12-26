struct Ferry {
    name: String,
}

impl Drop for Ferry {
    fn drop(&mut self) {
        println!("{} leaves the register", self.name);
    }
}

fn main() {
    let boxed = Box::new(Ferry { name: String::from("Heron") });
    let raw: *mut Ferry = Box::into_raw(boxed);
    println!("the Box is gone, nothing was dropped yet");
    // SAFETY: raw came from Box::into_raw, and is turned back exactly once.
    let again = unsafe { Box::from_raw(raw) };
    println!("the Box is back: {}", again.name);
}
