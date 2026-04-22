"use server";
const baseUrl = process.env.BASE_URL;

export const getBlogBySlug = async (slug: string) => {
  try {
    const res = await fetch(`${baseUrl}/client/blogBySlug`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ slug }),
      next: {
        revalidate: 60, // optional: enables edge/server caching for 60 seconds
      },
    });

    const data = await res.json();

    if (data?.statusCode === 401) {
      return {
        st: false,
        data: data.data,
        message: 'UnAuthorized.',
      };
    }

    return {
      st: data?.st,
      data: data?.data,
    };
  } catch (error) {
    return {
      st: false,
      message: 'An unexpected error occurred.',
    };
  }
};