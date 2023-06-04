export const ANIMATIONS = {
    left: {
        initial: {
            x: -100,
            opacity: 0
        },

        whileInView: {
            x: 0,
            opacity: 1
        },

        viewport: {
            once: true
        },

        transition: {
            delay: 0.2,
            duration: 0.5
        },
    },

    right: {
        initial: {
            x: 100,
            opacity: 0
        },

        whileInView: {
            x: 0,
            opacity: 1
        },

        viewport: {
            once: true
        },

        transition: {
            delay: 0.2,
            duration: 0.5
        },
    },

    up: {
        initial: {
            y: 100,
            opacity: 0
        },

        whileInView: {
            y: 0,
            opacity: 1
        },

        viewport: {
            once: true
        },

        transition: {
            delay: 0.2,
            duration: 0.5
        }
    }
}